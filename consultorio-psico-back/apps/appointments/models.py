import uuid
from django.db import models
from apps.users.models import PatientProfile
from apps.psychologists.models import PsychologistProfile, SessionRate


class Appointment(models.Model):
    STATUS_CHOICES = [
        ('pending', 'Pendiente'),
        ('confirmed', 'Confirmada'),
        ('completed', 'Completada'),
        ('cancelled', 'Cancelada'),
        ('no_show', 'No asistió'),
    ]
    MODALITY_CHOICES = [
        ('online', 'Online'),
        ('presential', 'Presencial'),
    ]
    SESSION_TYPE_CHOICES = [
        ('individual', 'Individual'),
        ('couple', 'Pareja'),
        ('family', 'Familia'),
    ]

    id              = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    patient         = models.ForeignKey(PatientProfile, on_delete=models.PROTECT, related_name='appointments')
    psychologist    = models.ForeignKey(PsychologistProfile, on_delete=models.PROTECT, related_name='appointments')
    session_rate    = models.ForeignKey(SessionRate, on_delete=models.SET_NULL, null=True, blank=True)
    scheduled_at    = models.DateTimeField()
    duration_min    = models.SmallIntegerField(default=50)
    status          = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    session_type    = models.CharField(max_length=20, choices=SESSION_TYPE_CHOICES, default='individual')
    modality        = models.CharField(max_length=20, choices=MODALITY_CHOICES, default='online')
    meeting_url     = models.URLField(max_length=500, null=True, blank=True)
    patient_notes   = models.TextField(null=True, blank=True)
    price           = models.DecimalField(max_digits=8, decimal_places=2, null=True, blank=True)
    cancelled_at    = models.DateTimeField(null=True, blank=True)
    cancellation_reason = models.TextField(null=True, blank=True)
    created_at      = models.DateTimeField(auto_now_add=True)
    updated_at      = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'appointments'

    def __str__(self):
        return f'{self.patient} — {self.psychologist} — {self.scheduled_at}'


class Review(models.Model):
    id              = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    appointment     = models.OneToOneField(Appointment, on_delete=models.PROTECT, related_name='review')
    patient         = models.ForeignKey(PatientProfile, on_delete=models.PROTECT, related_name='reviews')
    psychologist    = models.ForeignKey(PsychologistProfile, on_delete=models.PROTECT, related_name='reviews')
    rating          = models.SmallIntegerField()
    comment         = models.TextField(null=True, blank=True)
    is_anonymous    = models.BooleanField(default=False)
    psychologist_reply = models.TextField(null=True, blank=True)
    created_at      = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'reviews'

    def __str__(self):
        return f'{self.patient} → {self.psychologist} ({self.rating}★)'