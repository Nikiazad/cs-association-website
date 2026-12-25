from django.contrib import admin
from django.utils import timezone
from .models import Issue

# Register your models here.

@admin.register(Issue)
class IssueAdmin(admin.ModelAdmin):
    list_display=('title','issue_number','is_published','published_at')
    list_filter=('is_published',)
    search_fields=('title','slug')
    readonly_fields = ('slug',)

    def save_model(self,request,obj,form,change):
        obj.slug=f'issue-{obj.issue_number}'
        if obj.is_published and not obj.published_at:
            obj.published_at=timezone.now()
        super().save_model(request,obj,form,change)