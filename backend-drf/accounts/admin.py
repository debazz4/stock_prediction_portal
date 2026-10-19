
from django.contrib import admin
from django.contrib.auth.admin import UserAdmin

from .models import User


@admin.register(User)
class CustomUserAdmin(UserAdmin):
    ordering = ("email",)
    list_display = (
        "email",
        "username",
        "display_name",
        "account_type",
        "is_email_verified",
        "is_active",
        "is_staff",
        "created_at",
    )
    list_filter = (
        "account_type",
        "is_email_verified",
        "is_active",
        "is_staff",
        "is_superuser",
    )
    search_fields = ("email", "display_name", "username",)
    readonly_fields = ("id", "created_at", "updated_at")

    fieldsets = (
        (None, {"fields": ("email", "password")}),
        (
            "Personal Information",
            {"fields": ("display_name", "username", "first_name", "last_name", "timezone")},
        ),
        (
            "Account Permissions",
            {
                "fields": (
                    "account_type",
                    "is_email_verified",
                    "is_active",
                    "is_staff",
                    "is_superuser",
                    "groups",
                    "user_permissions",
                )
            },
        ),
        ("Important Dates", {"fields": ("last_login", "date_joined")}),
        ("Audit Information", {"fields": ("id", "created_at", "updated_at")}),
    )

    add_fieldsets = (
        (
            None,
            {
                "classes": ("wide",),
                "fields": (
                    "email",
                    "display_name",
                    "password1",
                    "password2",
                    "account_type",
                    "is_active",
                    "is_staff",
                ),
            },
        ),
    )

    filter_horizontal = ("groups", "user_permissions")
    list_per_page = 50
