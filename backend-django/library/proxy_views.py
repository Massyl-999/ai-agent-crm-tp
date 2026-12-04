import httpx
from django.conf import settings
from django.http import JsonResponse, StreamingHttpResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_POST


def agent_health(request):
    try:
        response = httpx.get(
            f"{settings.FASTAPI_AGENT_URL}/health",
            timeout=5,
        )
        response.raise_for_status()

        return JsonResponse(
            {
                "django": "ok",
                "fastapi": response.json(),
            }
        )
    except httpx.HTTPError as error:
        return JsonResponse(
            {
                "django": "error",
                "message": str(error),
            },
            status=502,
        )


@csrf_exempt
@require_POST
def agent_proxy(request):
    headers = {
        "Accept": request.headers.get("Accept", "text/event-stream"),
        "Content-Type": request.headers.get(
            "Content-Type",
            "application/json",
        ),
    }

    def stream_fastapi_response():
        with httpx.Client(timeout=None) as client:
            with client.stream(
                "POST",
                settings.FASTAPI_AGENT_URL,
                headers=headers,
                content=request.body,
            ) as response:
                for chunk in response.iter_raw():
                    yield chunk

    response = StreamingHttpResponse(
        stream_fastapi_response(),
        content_type="text/event-stream",
    )
    response["Cache-Control"] = "no-cache"
    response["X-Accel-Buffering"] = "no"

    return response