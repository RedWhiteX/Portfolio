# portfolio/views.py
from rest_framework import viewsets, status
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Project, Skill
from .serializers import ProjectSerializer, SkillSerializer

class ProjectViewSet(viewsets.ReadOnlyModelViewSet):
    """
    A simple ViewSet for viewing projects.
    """
    queryset = Project.objects.all()
    serializer_class = ProjectSerializer

class SkillViewSet(viewsets.ReadOnlyModelViewSet):
    """
    A simple ViewSet for viewing skills.
    """
    queryset = Skill.objects.all()
    serializer_class = SkillSerializer
    
    
    

from rest_framework import viewsets, status
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Project, Skill
from .serializers import ProjectSerializer, SkillSerializer
from django.core.mail import send_mail # <-- NEW IMPORT
from django.conf import settings # <-- NEW IMPORT
    
    
@api_view(['POST'])
def contact_form(request):
    try:
        name = request.data.get('name')
        email = request.data.get('email')
        message = request.data.get('message')

        # Prepare the email content
        subject = f"New Portfolio Message from {name}"
        full_message = f"""
        You have received a new message from your portfolio contact form.

        Name: {name}
        Email: {email}
        
        Message:
        {message}
        """
        
        # Send the email
        send_mail(
            subject=subject,
            message=full_message,
            from_email=settings.EMAIL_HOST_USER, # The email you configured
            recipient_list=[settings.EMAIL_HOST_USER], # The email it will be sent TO
            fail_silently=False,
        )
        
        return Response({"message": "Message sent successfully!"}, status=status.HTTP_200_OK)

    except Exception as e:
        print(e) # For debugging in your terminal
        return Response({"error": "An error occurred while sending the email."}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
