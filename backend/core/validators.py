from django.core.exceptions import ValidationError
from django.core.validators import FileExtensionValidator
from PIL import Image

def validate_image(file):
    extension_validator=FileExtensionValidator(allowed_extensions=['jpg','png','webp'],message='فرمت تصویر باید jpg-png-webp باشد')
    extension_validator(file)
    max_size=2*1024*1024
    if file.size>max_size:
        raise ValidationError('حجم تصویر نباید بیش از 2 مگابایت باشد')
    try:
        with Image.open(file) as image:
            image.verify()
            if image.format not in ['PNG','WEBP','JPEG']:
                raise ValidationError('فرمت واقعی تصویر مجاز نیست')
    except (OSError,SyntaxError,Image.DecompressionBombError):
        raise ValidationError('فایل انتخاب شده تصویر معتبر نیست')
    finally:
        file.seek(0)