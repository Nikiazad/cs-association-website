from django.contrib import admin
from .models import Honor
# Register your models here.

@admin.register(Honor)
class HonorAdmin(admin.ModelAdmin):
    list_display=("title","date","order","is_published")
    search_fields=("title","description")
    list_filter=("is_published",)
    ordering=("-date","order")