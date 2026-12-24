
from django.contrib import admin
from .models import Professor


@admin.register(Professor)
class ProfessorAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "name",
        "academic_rank",
        "order",
        "is_active",
    )

    list_filter = (
        "is_active",
        "academic_rank",
    )

    search_fields = (
        "name",
        "academic_rank",
        "research_interests",
    )

    ordering = (
        "order",
        "name",
    )

    list_editable = (
        "order",
        "is_active",
    )
