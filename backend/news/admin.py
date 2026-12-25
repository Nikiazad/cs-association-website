from django.contrib import admin
from .models import News
# Register your models here.

@admin.register(News)
class NewsAdmin(admin.ModelAdmin):
    list_display=("title","slug","author","published_at","is_published",)
    search_fields=("title","summary","body",)
    list_filter=("is_published","published_at",)

    def save_model(self,request,obj,form,change):
        if not change and obj.author_id is None:
            obj.author=request.user
        super().save_model(request,obj,form,change)