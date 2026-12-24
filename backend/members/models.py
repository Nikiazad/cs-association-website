from django.db import models
from core.models import TimeStampedModel
# Create your models here.

class Member(TimeStampedModel):
    title=models.CharField(max_length=150)
    name=models.CharField(max_length=150)
    photo=models.ImageField(upload_to="members/",blank=True,null=True)
    bio=models.TextField(blank=True)
    order=models.PositiveIntegerField(default=0)
    is_board=models.BooleanField(default=False)
    is_active=models.BooleanField(default=True)
    class Meta:
        ordering=["order","name"]
    def __str__(self):
        return self.name