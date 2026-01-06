package com.swati.ecommerce.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

import com.swati.ecommerce.model.Product;
import com.swati.ecommerce.repo.ProductRepo;

@Service
public class ProductService {

    @Autowired
    private ProductRepo  repo;

    public List<Product> getAllProducts() {
         return repo.findAll();

    }

    public Product getProductById(int id) {
        return repo.findById(id).orElse(null);

    }

   
 public Product addProduct(Product product, MultipartFile imageFile) throws IOException {
        product.setImageName(imageFile.getOriginalFilename());
        product.setImageType(imageFile.getContentType());
        product.setImageData(imageFile.getBytes());

        return repo.save(product);
    }

 public Product updateProduct(int id, Product product, MultipartFile imageFile) throws IOException {

        product.setImageName(imageFile.getOriginalFilename());
        product.setImageType(imageFile.getContentType());
        product.setImageData(imageFile.getBytes());
        return repo.save(product);
    }

    public void deleteProduct(int id) {
        repo.deleteById(id);
    }


    public List<Product> searchProducts(String keyword) {
        return repo.searchProducts(keyword);
    }

    // public Product getProduct(int id) {
    //     // TODO Auto-generated method stub
    //     throw new UnsupportedOperationException("Unimplemented method 'getProduct'");
    // }
    public Product getProduct(int id) {
    return repo.findById(id).orElse(null);
}
}