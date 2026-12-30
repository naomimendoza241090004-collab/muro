import json
from django.http import JsonResponse
from django.shortcuts import render
from django.views.decorators.csrf import csrf_exempt
from .models import Recado
from .validaciones import recado_valido


def inicio(request):
    return render(request, "codigo.html")


@csrf_exempt
def api_recados(request):
    if request.method == "GET":
        datos = list(
            Recado.objects.order_by("-id").values(
                "id", "autor", "texto", "avatar", "likes"
            )
        )
        return JsonResponse(datos, safe=False)

    if request.method == "POST":
        cuerpo = json.loads(request.body)
        texto = cuerpo.get("texto", "")
        autor = cuerpo.get("autor", "Anónimo").strip() or "Anónimo"
        avatar = (cuerpo.get("avatar") or "pikachu").strip().lower()[:30] or "pikachu"
        if not recado_valido(texto):
            return JsonResponse({"error": "Texto inválido"}, status=400)
        recado = Recado.objects.create(autor=autor[:50], texto=texto, avatar=avatar)
        return JsonResponse(
            {
                "id": recado.id,
                "autor": recado.autor,
                "texto": recado.texto,
                "avatar": recado.avatar,
                "likes": recado.likes,
            },
            status=201,
        )


@csrf_exempt
def api_like(request, recado_id):
    recado = Recado.objects.get(id=recado_id)
    recado.likes += 1
    recado.save()
    return JsonResponse({"id": recado.id, "likes": recado.likes})