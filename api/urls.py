from django.urls import path
from . import views

urlpatterns = [
    path('health', views.health),
    path('transfers', views.create_transfer),
]