
from django.urls import reverse
from rest_framework import status
from rest_framework.test import APITestCase

from .models import Album, Photo


class GalleryAPITests(APITestCase):

    def setUp(self):
        self.album = Album.objects.create(
            title="Test Gallery",
            slug="test-gallery",
            description="Test album",
            is_published=True,
        )

        self.unpublished_album = Album.objects.create(
            title="Unpublished Gallery",
            slug="unpublished-gallery",
            is_published=False,
        )

        Photo.objects.create(
            album=self.album,
            image="gallery/photos/second.jpg",
            caption="Second Photo",
            order=2,
        )

        Photo.objects.create(
            album=self.album,
            image="gallery/photos/first.jpg",
            caption="First Photo",
            order=1,
        )

    def test_album_list_returns_only_published_albums(self):
        response = self.client.get(reverse("album-list"))

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["count"], 1)
        self.assertEqual(
            response.data["results"][0]["slug"],
            "test-gallery",
        )

    def test_album_list_includes_photos_count(self):
        response = self.client.get(reverse("album-list"))

        self.assertEqual(
            response.data["results"][0]["photos_count"],
            2,
        )

    def test_album_detail_returns_photos_in_order(self):
        response = self.client.get(
            reverse("album-detail", kwargs={"slug": "test-gallery"})
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data["photos"]), 2)

        self.assertEqual(
            response.data["photos"][0]["caption"],
            "First Photo",
        )
        self.assertEqual(
            response.data["photos"][1]["caption"],
            "Second Photo",
        )

    def test_unpublished_album_detail_returns_404(self):
        response = self.client.get(
            reverse(
                "album-detail",
                kwargs={"slug": "unpublished-gallery"},
            )
        )

        self.assertEqual(response.status_code, status.HTTP_404_NOT_FOUND)
