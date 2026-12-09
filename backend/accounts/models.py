from django.contrib.auth.models import AbstractUser


class User(AbstractUser):
    """Custom user model. Extra fields and info from users will be added later."""