from django.contrib import admin
from django.urls import path
from recados import views

urlpatterns = [
    path("", views.inicio, name="inicio"),
    path("admin/", admin.site.urls),
    path("api/recados/", views.api_recados, name="api_recados"),
    path("api/recados/<int:recado_id>/like/", views.api_like, name="api_like"),
]