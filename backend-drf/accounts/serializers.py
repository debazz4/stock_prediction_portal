from .models import User
from rest_framework import serializers

class UserSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=8, style={'input_type':'password'})
    class Meta:
        model = User
        fields = ["email", "username", "password"]

    def create(self, validated_data):
        user = User.objects.create_user(
            validated_data["email"],
            validated_data["username"],
            validated_data["password"],
        )
        # user = User.objects.create_user(**validated_data)
        return user