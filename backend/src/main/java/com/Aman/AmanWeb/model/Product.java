package com.Aman.AmanWeb.model;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Date;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Entity
public class Product {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int prodId;
    private String name;
    private double price;
    private boolean available;
    private String desc;
    private String brand;
    private Date releaseDate;
    private String category;
    private int quantity;

    private String imageName;
    private String imageType;
    @Lob
    private byte[] imageData;

}
