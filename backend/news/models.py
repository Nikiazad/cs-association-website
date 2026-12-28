from django.db import models
from core.models import TimeStampedModel
from django.conf import settings
from django.db.models import F
from django.utils import timezone
from core.validators import validate_image
# Create your models here.

class News(TimeStampedModel):
    title=models.CharField(max_length=255)
    slug=models.SlugField(max_length=255,unique=True)
    summary=models.TextField()
    body=models.TextField()
    cover_image=models.ImageField(upload_to="news/",null=True,blank=True,validators=[validate_image])
    published_at=models.DateTimeField(null=True,blank=True)
    is_published=models.BooleanField(default=False)
    author=models.ForeignKey(settings.AUTH_USER_MODEL,
                             on_delete=models.SET_NULL,
                             null=True,
                             blank=True,
                             related_name="news_articles",)
    
    class Meta:
        ordering=[F("published_at").desc(nulls_last=True)]

    def save(self,*args,**kwargs):
        if self.is_published and self.published_at is None:
            self.published_at=timezone.now()
        super().save(*args,**kwargs)
        
    def __str__(self):
        return self.title