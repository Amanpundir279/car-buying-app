package com.Aman.AmanWeb.controller;

import com.Aman.AmanWeb.model.Product;
import com.Aman.AmanWeb.service.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
@RequestMapping("/api")
public class ProductController {
   @Autowired
        ProductService service;
   @GetMapping("/products")
        public ResponseEntity<List<Product>> getAllProducts(){
        return  new ResponseEntity<>(service.getAllProducts(), HttpStatus.OK);
    }
    @GetMapping("/product/{id}")
public ResponseEntity<Product> getProduct( @PathVariable int id){
       Product product = service.getProductById(id);
       if(product != null)
       return new ResponseEntity<>(service.getProductById(id),HttpStatus.OK);
       else return new ResponseEntity<>(HttpStatus.NOT_FOUND);
    }
    @PostMapping("/product")
    public ResponseEntity<?> addProduct(@RequestPart Product product,
                                        @RequestPart MultipartFile imageFile){
       try{
           Product product1 =service.addProduct(product,imageFile);
           return new ResponseEntity<>(product1,HttpStatus.CREATED);

       }
       catch(Exception e){
           return new ResponseEntity<>(HttpStatus.BAD_REQUEST);

        }

    }
    @GetMapping("/product/{productId}/image")
    public ResponseEntity<byte[]> getImageByProductId(@PathVariable int productId){
       Product product = service.getProductById(productId);
       byte[] imageFile = product.getImageData();
       return new ResponseEntity<>(imageFile, HttpStatus.OK);
    }


@PutMapping("/product/{id}")
public ResponseEntity<String> updateProduct(@PathVariable int id,
                                            @RequestPart Product product,
                                            @RequestPart MultipartFile imageFile){

    Product product1 =null;
    try{
        product1=service.updateProduct(id,product,imageFile);

    }catch (IOException e){
        return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
    }

    if(product1 != null)
        return new ResponseEntity<>("Updated",HttpStatus.OK);
    else return new ResponseEntity<>("Product not found",HttpStatus.NOT_FOUND);


}

@DeleteMapping("/product/{id}")
    public ResponseEntity<String> deleteProduct(@PathVariable int id) {
    Product product = service.getProductById(id);
    if (product != null) {
        service.deleteProduct(id);
        return new ResponseEntity<>("Deleted", HttpStatus.OK);
    }
    else return new ResponseEntity<>("Product not found",HttpStatus.NOT_FOUND);
}
}