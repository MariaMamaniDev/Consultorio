from rest_framework import serializers
from .models import User, PatientProfile
import bcrypt


class PatientProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = PatientProfile
        fields = [
            'id', 'first_name', 'last_name',
            'birth_date', 'district', 'phone',
            'created_at', 'updated_at',
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']


class UserSerializer(serializers.ModelSerializer):
    patient_profile = PatientProfileSerializer(read_only=True)

    class Meta:
        model = User
        fields = [
            'id', 'email', 'role', 'status',
            'created_at', 'patient_profile',
        ]
        read_only_fields = ['id', 'created_at', 'status']


class RegisterSerializer(serializers.ModelSerializer):
    password   = serializers.CharField(write_only=True, min_length=8)
    first_name = serializers.CharField(write_only=True)
    last_name  = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ['email', 'password', 'role', 'first_name', 'last_name']

    def create(self, validated_data):
        first_name = validated_data.pop('first_name')
        last_name  = validated_data.pop('last_name')
        password   = validated_data.pop('password')

        password_hash = bcrypt.hashpw(
            password.encode('utf-8'),
            bcrypt.gensalt()
        ).decode('utf-8')

        user = User.objects.create(
            password_hash=password_hash,
            **validated_data
        )

        if user.role == 'patient':
            PatientProfile.objects.create(
                user=user,
                first_name=first_name,
                last_name=last_name,
            )

        return user


class LoginSerializer(serializers.Serializer):
    email    = serializers.EmailField()
    password = serializers.CharField(write_only=True)