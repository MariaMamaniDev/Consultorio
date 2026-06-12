import uuid
from django.db import models
from apps.users.models import User


class Specialty(models.Model):
    id          = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    name        = models.CharField(max_length=150)
    slug        = models.SlugField(max_length=80, unique=True)
    description = models.TextField(null=True, blank=True)
    is_active   = models.BooleanField(default=True)

    class Meta:
        db_table = 'specialties'
        verbose_name_plural = 'specialties'

    def __str__(self):
        return self.name


class PsychologistProfile(models.Model):
    VERIFICATION_CHOICES = [
        ('pending', 'Pendiente'),
        ('verified', 'Verificado'),
        ('rejected', 'Rechazado'),
    ]
    MODALITY_CHOICES = [
        ('online', 'Online'),
        ('presential', 'Presencial'),
        ('both', 'Ambos'),
    ]

    id                  = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    user                = models.OneToOneField(User, on_delete=models.CASCADE, related_name='psychologist_profile')
    first_name          = models.CharField(max_length=80)
    last_name           = models.CharField(max_length=80)
    registration_number = models.CharField(max_length=60, unique=True)
    verification_status = models.CharField(max_length=20, choices=VERIFICATION_CHOICES, default='pending')
    headline            = models.CharField(max_length=160, null=True, blank=True)
    bio                 = models.TextField(null=True, blank=True)
    years_of_experience = models.IntegerField(null=True, blank=True)
    modality            = models.CharField(max_length=20, choices=MODALITY_CHOICES, default='online')
    avatar_url          = models.URLField(max_length=500, null=True, blank=True)
    is_accepting_patients = models.BooleanField(default=True)
    specialties         = models.ManyToManyField(Specialty, through='PsychologistSpecialty')
    created_at          = models.DateTimeField(auto_now_add=True)
    updated_at          = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'psychologist_profiles'

    def __str__(self):
        return f'{self.first_name} {self.last_name}'


class PsychologistSpecialty(models.Model):
    psychologist = models.ForeignKey(PsychologistProfile, on_delete=models.CASCADE)
    specialty    = models.ForeignKey(Specialty, on_delete=models.CASCADE)
    is_primary   = models.BooleanField(default=False)

    class Meta:
        db_table = 'psychologist_specialties'
        unique_together = ('psychologist', 'specialty')


class SessionRate(models.Model):
    SESSION_TYPE_CHOICES = [
        ('individual', 'Individual'),
        ('couple', 'Pareja'),
        ('family', 'Familia'),
    ]

    id              = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    psychologist    = models.ForeignKey(PsychologistProfile, on_delete=models.CASCADE, related_name='session_rates')
    session_type    = models.CharField(max_length=20, choices=SESSION_TYPE_CHOICES)
    duration_min    = models.SmallIntegerField(default=50)
    price           = models.DecimalField(max_digits=8, decimal_places=2)
    is_active       = models.BooleanField(default=True)

    class Meta:
        db_table = 'session_rates'
        unique_together = ('psychologist', 'session_type')


class AvailabilityRule(models.Model):
    id              = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    psychologist    = models.ForeignKey(PsychologistProfile, on_delete=models.CASCADE, related_name='availability_rules')
    day_of_week     = models.SmallIntegerField()  # 0=domingo, 1=lunes...
    start_time      = models.TimeField()
    end_time        = models.TimeField()
    is_active       = models.BooleanField(default=True)

    class Meta:
        db_table = 'availability_rules'