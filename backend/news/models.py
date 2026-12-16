from django.db import models
from core.models import TimeStampedModel
from django.conf import settings
# Create your models here.

class News(TimeStampedModel):
    title=models.CharField(max_length=255)
    slug=models.SlugField(max_length=255,unique=True)
    summary=models.TextField()
    body=models.TextField()
    cover_image=models.ImageField(upload_to="news/",null=True,blank=True)
    published_at=models.DateTimeField(null=True,blank=True)
    is_published=models.BooleanField(default=False)
    author=models.ForeignKey(settings.AUTH_USER_MODEL,
                             on_delete=models.SET_NULL,
                             null=True,
                             blank=True,
                             related_name="news_articles",)
    
    class Meta:
        ordering=["-published_at"]

    def __str__(self):
        return self.title