from django.db import models

class Employee(models.Model):
    iname = models.CharField(max_length=100)
    email = models.EmailField(unique=True)
    age = models.IntegerField()
    department = models.CharField(max_length=100)
    salary = models.DecimalField(max_digits=10, decimal_places=2)
    experience = models.IntegerField()
    picture = models.ImageField(upload_to='employees/', null=True, blank=True)

    def __str__(self):
        return self.iname
