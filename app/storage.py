"""
Backblaze B2 Storage Integration
Handles image uploads to Backblaze B2 bucket
"""

from b2sdk.v2 import B2Api, InMemoryAccountInfo
from fastapi import UploadFile, HTTPException
from typing import List, Optional
import uuid
from datetime import datetime
from app.core.config import settings

class BackblazeStorage:
    """Handle Backblaze B2 storage operations for parking spot images"""
    
    def __init__(self):
        """Initialize Backblaze B2 client with application key"""
        from b2sdk.v2 import InMemoryAccountInfo as B2InMemoryAccountInfo
        
        self.info = B2InMemoryAccountInfo()
        self.b2_api = B2Api(self.info)  # type: ignore
        
        # Authorize the B2 account
        self.b2_api.authorize_account(
            "production",
            settings.BACKBLAZE_KEY_ID,
            settings.BACKBLAZE_APP_KEY
        )
        
        # Get the bucket
        self.bucket_name = settings.BACKBLAZE_BUCKET_NAME
        self.folder_path = settings.BACKBLAZE_FOLDER_PATH
        self.bucket = self.b2_api.get_bucket_by_name(self.bucket_name)
    
    async def upload_parking_image(
        self, 
        file: UploadFile, 
        user_id: str,
        spot_id: Optional[str] = None
    ) -> str:
        """
        Upload a parking spot image to Backblaze B2 Storage
        
        Args:
            file: The image file to upload
            user_id: ID of the user uploading the image
            spot_id: Optional parking spot ID (for organizing files)
        
        Returns:
            Public URL of the uploaded image
        
        Raises:
            HTTPException: If upload fails
        """
        try:
            # Validate file type
            if not file.content_type or not file.content_type.startswith('image/'):
                raise HTTPException(
                    status_code=400, 
                    detail="Only image files are allowed"
                )
            
            # Read file content
            file_content = await file.read()
            
            # Validate file size (max 10MB)
            if len(file_content) > 10 * 1024 * 1024:  # 10MB
                raise HTTPException(
                    status_code=400,
                    detail="File size exceeds 10MB limit"
                )
            
            # Generate filename with timestamp_userid format
            file_extension = file.filename.split('.')[-1] if file.filename and '.' in file.filename else 'jpg'
            timestamp = datetime.now().strftime('%Y%m%d_%H%M%S')
            unique_id = str(uuid.uuid4())[:8]
            
            # Format: carparking/{timestamp}_{userid}_{uniqueid}.jpg
            filename = f"{timestamp}_{user_id}_{unique_id}.{file_extension}"
            file_path = f"{self.folder_path}/{filename}"
            
            # Upload to Backblaze B2
            uploaded_file = self.bucket.upload_bytes(
                data_bytes=file_content,
                file_name=file_path,
                content_type=file.content_type
            )
            
            # Get public URL
            # Format: https://f{bucket_id}.backblazeb2.com/file/{bucket_name}/{file_path}
            download_url = self.b2_api.get_download_url_for_file_name(
                self.bucket_name,
                file_path
            )
            
            return download_url
            
        except HTTPException:
            raise
        except Exception as e:
            raise HTTPException(
                status_code=500,
                detail=f"Failed to upload image to Backblaze: {str(e)}"
            )
    
    async def upload_multiple_images(
        self,
        files: List[UploadFile],
        user_id: str,
        spot_id: Optional[str] = None
    ) -> List[str]:
        """
        Upload multiple parking spot images
        
        Args:
            files: List of image files to upload
            user_id: ID of the user uploading the images
            spot_id: Optional parking spot ID
        
        Returns:
            List of public URLs for uploaded images
        """
        if len(files) > 8:
            raise HTTPException(
                status_code=400,
                detail="Maximum 8 images allowed per parking spot"
            )
        
        uploaded_urls = []
        for file in files:
            try:
                url = await self.upload_parking_image(file, user_id, spot_id)
                uploaded_urls.append(url)
            except Exception as e:
                # If any upload fails, we continue but log the error
                print(f"Failed to upload {file.filename}: {str(e)}")
                continue
        
        if not uploaded_urls:
            raise HTTPException(
                status_code=500,
                detail="Failed to upload any images"
            )
        
        return uploaded_urls
    
    async def delete_image(self, image_url: str) -> bool:
        """
        Delete an image from Backblaze B2 Storage
        
        Args:
            image_url: Public URL of the image to delete
        
        Returns:
            True if deletion was successful
        """
        try:
            # Extract file path from public URL
            # URL format: https://f{id}.backblazeb2.com/file/{bucket_name}/{folder}/{filename}
            url_parts = image_url.split(f"/{self.bucket_name}/")
            if len(url_parts) < 2:
                raise ValueError("Invalid image URL format")
            
            file_path = url_parts[1]
            
            # Get file info and delete
            file_version = self.bucket.get_file_info_by_name(file_path)
            self.b2_api.delete_file_version(
                file_version.id_,
                file_path
            )
            
            return True
            
        except Exception as e:
            print(f"Failed to delete image from Backblaze: {str(e)}")
            return False
    
    async def delete_multiple_images(self, image_urls: List[str]) -> int:
        """
        Delete multiple images from Supabase Storage
        
        Args:
            image_urls: List of public URLs to delete
        
        Returns:
            Number of successfully deleted images
        """
        deleted_count = 0
        for url in image_urls:
            if await self.delete_image(url):
                deleted_count += 1
        
        return deleted_count


# Create singleton instance
storage = BackblazeStorage()
