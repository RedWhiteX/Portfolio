# portfolio/serializers.py
from rest_framework import serializers
from .models import Project, Skill

class SkillSerializer(serializers.ModelSerializer):
    class Meta:
        model = Skill
        fields = ['id', 'name', 'level']

class ProjectSerializer(serializers.ModelSerializer):
    # This new line tells DRF to use our custom method below for the videoUrl field.
    videoUrl = serializers.SerializerMethodField()

    class Meta:
        model = Project
        # Make sure 'videoUrl' is still in this list!
        fields = ['id', 'title', 'description', 'githubLink', 'liveDemoLink', 'videoUrl']

    # This is the new custom method. It gets the full request context
    # and builds the complete, absolute URL for the video file.
    def get_videoUrl(self, obj):
        request = self.context.get('request')
        if obj.videoUrl and hasattr(obj.videoUrl, 'url'):
            return request.build_absolute_uri(obj.videoUrl.url)
        return None