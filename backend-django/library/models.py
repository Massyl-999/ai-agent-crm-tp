from django.db import models


class Author(models.Model):
    full_name = models.CharField(max_length=150)
    email = models.EmailField(unique=True)

    def __str__(self):
        return self.full_name


class Book(models.Model):
    title = models.CharField(max_length=200)
    isbn = models.CharField(max_length=13, unique=True)
    published_year = models.PositiveIntegerField()
    available_copies = models.PositiveIntegerField(default=1)
    author = models.ForeignKey(
        Author,
        on_delete=models.CASCADE,
        related_name="books",
    )

    def __str__(self):
        return self.title


class Loan(models.Model):
    book = models.ForeignKey(
        Book,
        on_delete=models.CASCADE,
        related_name="loans",
    )
    borrower_name = models.CharField(max_length=150)
    borrowed_at = models.DateTimeField(auto_now_add=True)
    returned_at = models.DateTimeField(null=True, blank=True)

    def __str__(self):
        return f"{self.book.title} — {self.borrower_name}"