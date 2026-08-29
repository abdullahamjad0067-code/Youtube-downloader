from fastapi import APIRouter, HTTPException
from ..schemas.models import InfoRequest, VideoInfo, ErrorResponse
from ..services.extractor import extract_info_async, _ApiError

router = APIRouter()


@router.post(
    "/info",
    response_model=VideoInfo,
    responses={400: {"model": ErrorResponse}},
)
async def get_info(req: InfoRequest):
    try:
        return await extract_info_async(req.url)
    except _ApiError as e:
        raise HTTPException(status_code=400, detail={"type": e.type, "message": e.message})
    except Exception as e:
        raise HTTPException(
            status_code=400,
            detail={"type": "unknown", "message": "Couldn't process that link."},
        )
