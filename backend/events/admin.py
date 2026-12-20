from django.contrib import admin
from .models import Event


@admin.register(Event)
class EventAdmin(admin.ModelAdmin):
    list_display = ("title", "slug", "location", "starts_at", "is_published")
    search_fields = ("title", "description", "location")
    list_filter = ("is_published", "starts_at")