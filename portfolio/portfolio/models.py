# portfolio/models.py
from django.db import models

class Skill(models.Model):
    name = models.CharField(max_length=100)
    level = models.IntegerField() # A number from 0 to 100

    def __str__(self):
        return self.name

class Project(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField()
    githubLink = models.URLField(max_length=200)
    liveDemoLink = models.URLField(max_length=200, blank=True, null=True)
    videoUrl = models.FileField(upload_to='media/', max_length=254) # Or use FileField if you upload videos

    def __str__(self):
        return self.title