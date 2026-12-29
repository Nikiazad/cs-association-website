from django.db import models
from core.models import TimeStampedModel
from core.validators import validate_image

class Professor(TimeStampedModel):
    name = models.CharField(max_length=255)
    academic_rank = models.CharField(max_length=100)
    photo = models.ImageField(upload_to="professors/", null=True, blank=True,validators=[validate_image])
    bio = models.TextField(blank=True)
    research_interests = models.TextField(blank=True)
    order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ["order", "name"]
        verbose_name = "استاد"
        verbose_name_plural = "استادان"

    def __str__(self):
        return self.name
