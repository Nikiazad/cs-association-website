from django.db import models
from core.models import TimeStampedModel
from core.validators import validate_image

# Create your models here.

class Issue(TimeStampedModel):
    title=models.CharField(max_length=255)
    slug=models.SlugField(unique=True)
    issue_number=models.PositiveIntegerField(unique=True)
    cover_image=models.ImageField(upload_to='magazine/',null=True,blank=True,validators=[validate_image])
    published_at=models.DateTimeField(null=True,blank=True)
    is_published=models.BooleanField(default=False)

    class Meta:
        ordering=['-issue_number']

    def __str__(self):
        return self.title