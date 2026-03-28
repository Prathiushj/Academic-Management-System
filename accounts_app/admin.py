from django.contrib import admin
from accounts_app.models import (
	Profile,
	Professor
)

@admin.register(Profile)
class ProfileAdmin(admin.ModelAdmin):
    list_display = ('uuid', 'first_name', 'last_name', 'email', 'username',
                    'created_at', 'modified_at')
    search_fields = ('uuid', 'username')


@admin.register(Professor)
class ProfessorAdmin(admin.ModelAdmin):
    list_display = ('uuid', 'first_name', 'last_name', 'primary_email',
                    'created_at', 'modified_at')
    search_fields = ('uuid', 'first_name', 'last_name',
                     'primary_email')
    autocomplete_fields = ['profile']