from django.utils.decorators import method_decorator
from django.views.decorators.cache import never_cache
from drf_spectacular.utils import extend_schema, inline_serializer
from rest_framework import serializers
from rest_framework.authentication import SessionAuthentication
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView


@method_decorator(never_cache, name="dispatch")
class MeView(APIView):
    authentication_classes = [SessionAuthentication]
    permission_classes = [AllowAny]

    @extend_schema(
        responses=inline_serializer(
            name="CurrentUser",
            fields={
                "is_authenticated": serializers.BooleanField(),
                "username": serializers.CharField(required=False),
                "is_staff": serializers.BooleanField(required=False),
            },
        )
    )
    def get(self, request):
        user = request.user
        if not user.is_authenticated:
            return Response({"is_authenticated": False})
        return Response(
            {
                "is_authenticated": True,
                "username": user.get_username(),
                "is_staff": user.is_staff,
            }
        )