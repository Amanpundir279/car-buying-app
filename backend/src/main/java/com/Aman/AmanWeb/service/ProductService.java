    package com.Aman.AmanWeb.service;

    import com.Aman.AmanWeb.model.Product;
    import com.Aman.AmanWeb.repo.ProductRepo;
    import org.springframework.beans.factory.annotation.Autowired;
    import org.springframework.stereotype.Service;
    import org.springframework.web.multipart.MultipartFile;

    import java.io.IOException;
    import java.util.ArrayList;
    import java.util.Arrays;
    import java.util.List;
    @Service
    public class ProductService {
        @Autowired

        ProductRepo repo;

        public List<Product> getAllProducts(){
            return repo.findAll();

        }

        public Product getProductById(int id) {
            return repo.findById(id).orElseThrow(() -> new RuntimeException("Product not found"));
        }

        public Product addProduct(Product product, MultipartFile imageFile) throws IOException {
            product.setImageName(imageFile.getOriginalFilename());
            product.setImageType(imageFile.getContentType());
            product.setImageData(imageFile.getBytes());
            return repo.save(product);
        }

        public Product updateProduct( int id,Product product, MultipartFile imageFile) throws IOException {
           product.setImageName(imageFile.getContentType());
           product.setImageType(imageFile.getOriginalFilename());
           product.setImageData(imageFile.getBytes());
           return repo.save(product);


        }

        public void deleteProduct(int id) {
            repo.deleteById(id);
        }
    }
