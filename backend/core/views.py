from rest_framework.generics import ListCreateAPIView, RetrieveUpdateDestroyAPIView
from .models import Category, Product
from .serializers import CategorySerializer, ProductSerializer
from rest_framework.generics import CreateAPIView
from .serializers import RegisterSerializer


class CategoryListCreateView(ListCreateAPIView):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer


class CategoryDetailView(RetrieveUpdateDestroyAPIView):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer


class ProductListCreateView(ListCreateAPIView):
    serializer_class = ProductSerializer

    def get_queryset(self):
        # Get all products
        queryset = Product.objects.all()

        # Filter by category slug
        category = self.request.query_params.get("category")
        if category:
            queryset = queryset.filter(category__slug=category)

        # Filter featured products
        is_featured = self.request.query_params.get("is_featured")
        if is_featured:
            queryset = queryset.filter(
                is_featured=is_featured.lower() == "true"
            )

        # Filter new products
        is_new = self.request.query_params.get("is_new")
        if is_new:
            queryset = queryset.filter(
                is_new=is_new.lower() == "true"
            )

        # Filter popular products
        is_popular = self.request.query_params.get("is_popular")
        if is_popular:
            queryset = queryset.filter(
                is_popular=is_popular.lower() == "true"
            )

        return queryset


class ProductDetailView(RetrieveUpdateDestroyAPIView):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer

class RegisterView(CreateAPIView):
    serializer_class = RegisterSerializer
