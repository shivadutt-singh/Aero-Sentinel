import logging
from twilio.rest import Client
from app.core.config import settings

logger = logging.getLogger(__name__)

def dispatch_high_risk_alert(city_name: str, risk_score: int, reason: str):
    """
    Triggers an SMS alert to the designated authority if a zone crosses the critical threshold.
    """
    if not settings.TWILIO_ACCOUNT_SID or not settings.TWILIO_AUTH_TOKEN:
        logger.warning("Twilio credentials missing. Alert dispatch skipped.")
        return False

    try:
        client = Client(settings.TWILIO_ACCOUNT_SID, settings.TWILIO_AUTH_TOKEN)
        
        message_body = f"AERO-ALERT: {city_name} Risk {risk_score}%. Deploy units."

        message = client.messages.create(
            body=message_body,
            from_=settings.TWILIO_FROM_NUMBER,
            to=settings.ALERT_TARGET_NUMBER
        )
        
        logger.info(f"Critical SMS Alert dispatched to {settings.ALERT_TARGET_NUMBER}. SID: {message.sid}")
        return True

    except Exception as e:
        logger.error(f"Failed to dispatch Twilio SMS: {str(e)}")
        return False