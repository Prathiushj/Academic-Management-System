from django.contrib import admin
from org_app.models import (
	Org
)


@admin.register(Org)
class OrgAdmin(admin.ModelAdmin):
    pass
