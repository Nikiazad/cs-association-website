from django.db import models
from core.models import TimeStampedModel


class Album(TimeStampedModel):
    title = models.CharField(max_length=255)
    slug = models.SlugField(max_length=255, unique=True)
    description = models.TextField(blank=True)
    cover_image = models.ImageField(
        upload_to="gallery/covers/",
        null=True,
        blank=True,
    )
    event_date = models.DateField(null=True, blank=True)
    is_published = models.BooleanField(default=False)

    class Meta:
        ordering = ["-event_date", "-created_at"]
        indexes = [
            models.Index(fields=["is_published"]),
        ]

    def __str__(self):
        return self.title


class Photo(TimeStampedModel):
    album = models.ForeignKey(
        Album,
        on_delete=models.CASCADE,
        related_name="photos",
    )
    image = models.ImageField(upload_to="gallery/photos/")
    caption = models.CharField(max_length=255, blank=True)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "created_at"]
        indexes = [
            models.Index(fields=["album", "order"]),
        ]

    def __str__(self):
        return f"{self.album.title} - Photo {self.pk}"
