CREATE TABLE products (
                          prod_id BIGINT PRIMARY KEY AUTO_INCREMENT,
                          name VARCHAR(255),
                          price DECIMAL(12,2),
                          available BOOLEAN,
                          description VARCHAR(2000),
                          brand VARCHAR(255),
                          release_date DATE,
                          category VARCHAR(255),
                          quantity INT
);