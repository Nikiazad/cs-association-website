from rest_framework import serializers
from .models import Issue

class IssueListSerializer(serializers.ModelSerializer):
    class Meta:
        model=Issue
        fields=('title','slug','issue_number','cover_image','published_at')

class IssueDetailSerializer(IssueListSerializer):
    entry_url=serializers.SerializerMethodField()

    class Meta(IssueListSerializer.Meta):
        fields=IssueListSerializer.Meta.fields+('entry_url',)

    def get_entry_url(self,obj):
        return f'/magazine-issues/{obj.slug}/index.html'