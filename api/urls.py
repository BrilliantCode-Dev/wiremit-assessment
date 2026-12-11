from django.urls import path
from . import views

urlpatterns = [
    path('health', views.health),
    path('transfers', views.create_transfer),
    path('transfers/<int:transfer_id>', views.get_transfer),
    path('transfers/<int:transfer_id>/cancel', views.cancel_transfer),
]