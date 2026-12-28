
from django.contrib import admin
from .models import Album, Photo


class PhotoInline(admin.TabularInline):
    model = Photo
    extra = 1


@admin.register(Album)
class AlbumAdmin(admin.ModelAdmin):
    list_display = (
        "title",
        "slug",
        "event_date",
        "is_published",
    )
    list_filter = ("is_published", "event_date")
    search_fields = ("title", "slug")
    prepopulated_fields = {"slug": ("title",)}
    inlines = [PhotoInline]


@admin.register(Photo)
class PhotoAdmin(admin.ModelAdmin):
    list_display = ("album", "caption", "order", "created_at")
    list_filter = ("album",)
    search_fields = ("caption", "album__title")
    ordering = ("album", "order")
