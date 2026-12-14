USE mzansi_fresh;

INSERT INTO categories (category_name, description) VALUES
('Fruits', 'Fresh seasonal fruits'),
('Vegetables', 'Fresh vegetables'),
('Leafy Greens', 'Fresh leafy vegetables'),
('Herbs', 'Fresh herbs for cooking'),
('Pantry', 'Everyday grocery essentials');

INSERT INTO products
(category_id, product_name, description, price, stock_quantity)
VALUES

-- Fruits
(1, 'Apples', 'Fresh red apples', 25.00, 50),
(1, 'Bananas', 'Fresh bananas', 18.00, 60),
(1, 'Oranges', 'Juicy oranges', 22.00, 45),
(1, 'Grapes', 'Fresh seedless grapes', 35.00, 30),
(1, 'Pears', 'Fresh green pears', 28.00, 35),
(1, 'Watermelon', 'Fresh whole watermelon', 45.00, 20),

-- Vegetables
(2, 'Potatoes', 'Fresh potatoes', 20.00, 70),
(2, 'Carrots', 'Fresh carrots', 15.00, 55),
(2, 'Tomatoes', 'Fresh red tomatoes', 24.00, 50),
(2, 'Onions', 'Fresh brown onions', 18.00, 65),
(2, 'Cucumber', 'Fresh cucumber', 12.00, 40),
(2, 'Green Peppers', 'Fresh green peppers', 16.00, 35),

-- Leafy Greens
(3, 'Spinach', 'Fresh spinach bunch', 15.00, 30),
(3, 'Lettuce', 'Fresh lettuce heads', 18.00, 25),
(3, 'Cabbage', 'Fresh green cabbage', 22.00, 30),
(3, 'Kale', 'Fresh kale bunch', 20.00, 20),
(3, 'Swiss Chard', 'Fresh Swiss chard', 16.00, 25),
(3, 'Rocket', 'Fresh rocket leaves', 19.00, 15),

-- Herbs
(4, 'Parsley', 'Fresh parsley bunch', 10.00, 20),
(4, 'Coriander', 'Fresh coriander bunch', 10.00, 25),
(4, 'Mint', 'Fresh mint bunch', 12.00, 15),
(4, 'Rosemary', 'Fresh rosemary bunch', 14.00, 15),
(4, 'Thyme', 'Fresh thyme bunch', 13.00, 12),
(4, 'Basil', 'Fresh basil bunch', 15.00, 18),

-- Pantry
(5, 'Rice', 'White rice 1kg', 28.00, 40),
(5, 'Sugar', 'White sugar 1kg', 22.00, 35),
(5, 'Flour', 'Cake flour 1kg', 19.00, 30),
(5, 'Cooking Oil', 'Cooking oil 750ml', 32.00, 25),
(5, 'Salt', 'Table salt 500g', 9.00, 40),
(5, 'Oats', 'Rolled oats 1kg', 35.00, 20);