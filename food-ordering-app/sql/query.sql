CREATE TABLE menu_items (
    id SERIAL PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    category VARCHAR(10) NOT NULL CHECK (category IN ('veg', 'non-veg')) -- Restricts inputs to only these two options
);

CREATE TABLE cart_items (
    id SERIAL PRIMARY KEY,
    menu_item_id INT REFERENCES menu_items(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO menu_items (name, price, category) VALUES
('Paneer Butter Masala', 240.00, 'veg'),
('Chicken Tikka Masala', 280.00, 'non-veg'),
('Veg Hakka Noodles', 180.00, 'veg'),
('Chicken Biryani', 320.00, 'non-veg'),
('Crispy Corn Fry', 150.00, 'veg'),
('Mutton Rogan Josh', 420.00, 'non-veg'),
('Dal Makhani', 190.00, 'veg'),
('Chilli Chicken', 260.00, 'non-veg'),
('Margherita Pizza', 290.00, 'veg'),
('BBQ Chicken Wings', 220.00, 'non-veg');

INSERT INTO cart_items (menu_item_id) VALUES
(1),  
(4),  
(5);  

select * from menu_items;
select * from cart_items;

SELECT ci.id AS id,
mi.name
FROM cart_items ci
JOIN menu_items mi ON mi.id = ci.menu_item_id
ORDER BY ci.created_at DESC, mi.name ASC