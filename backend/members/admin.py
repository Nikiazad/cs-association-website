from django.contrib import admin
from .models import Member
# Register your models here.

@admin.register(Member)
class MemberAdmin(admin.ModelAdmin):
    list_display=("name","title","order","is_board","is_active")
    search_fields=("name",)
    list_filter=("is_board","is_active")
    list_editable=("order",)
    