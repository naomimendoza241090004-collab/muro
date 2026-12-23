from django.shortcuts import render
from .models import Recado


def inicio(request):
    recados = Recado.objects.all()
    return render(request, "codigo.html", {"recados": recados})