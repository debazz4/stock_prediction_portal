from django.shortcuts import render
from .serializers import UserSerializer, LoginUserSerializer
from rest_framework import generics
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.views import APIView
from rest_framework.response import Response
from .models import User

class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [AllowAny]

class LoginUserView(generics.RetrieveAPIView):
    serializer_class = LoginUserSerializer
    permission_classes = [IsAuthenticated]

    def get_object(self):
        return self.request.user 
    
class ProtectedView(APIView):
    permission_classes=[IsAuthenticated]

    def get(self, request):
        response = {
            'status': 'Request was permitted'
        }

        return Response(response)