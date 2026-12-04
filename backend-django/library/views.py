from rest_framework import viewsets

from .models import Author, Book, Loan
from .serializers import AuthorSerializer, BookSerializer, LoanSerializer


class AuthorViewSet(viewsets.ModelViewSet):
    queryset = Author.objects.all().order_by("full_name")
    serializer_class = AuthorSerializer


class BookViewSet(viewsets.ModelViewSet):
    queryset = Book.objects.all().order_by("title")
    serializer_class = BookSerializer


class LoanViewSet(viewsets.ModelViewSet):
    queryset = Loan.objects.all().order_by("-borrowed_at")
    serializer_class = LoanSerializer