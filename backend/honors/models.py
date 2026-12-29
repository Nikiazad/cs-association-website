from django.db import models
from core.models import TimeStampedModel
from core.validators import validate_image
# Create your models here.

class Honor(TimeStampedModel):
    title=models.CharField(max_length=255)
    description=models.TextField(blank=True)
    date=models.DateField()
    image=models.ImageField(upload_to="honors/",blank=True,null=True,validators=[validate_image])
    order=models.PositiveIntegerField(default=0)
    is_published=models.BooleanField(default=False)

    class Meta:
        ordering=["-date","order"]
    def __str__(self):
        return self.title