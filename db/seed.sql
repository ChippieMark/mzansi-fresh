USE mzansi_fresh;

INSERT INTO categories (category_name, description) VALUES
('Fruits', 'Fresh seasonal fruits'),
('Vegetables', 'Fresh vegetables'),
('Leafy Greens', 'Fresh leafy vegetables'),
('Herbs', 'Fresh herbs for cooking'),
('Pantry', 'Everyday grocery essentials');

INSERT INTO products
(category_id, product_name, description, unit, price, stock_quantity)
VALUES

-- Fruits
(1, 'Apples', 'Fresh red apples', 'per kg', 25.00, 50),
(1, 'Bananas', 'Fresh bananas', 'per kg', 18.00, 60),
(1, 'Oranges', 'Juicy oranges', 'per kg', 22.00, 45),
(1, 'Grapes', 'Fresh seedless grapes', 'per kg', 35.00, 30),
(1, 'Pears', 'Fresh green pears', 'per kg', 28.00, 35),
(1, 'Watermelon', 'Fresh whole watermelon', 'each', 45.00, 20),

-- Vegetables
(2, 'Potatoes', 'Fresh potatoes', 'per kg', 20.00, 70),
(2, 'Carrots', 'Fresh carrots', 'per kg', 15.00, 55),
(2, 'Tomatoes', 'Fresh red tomatoes', 'per kg', 24.00, 50),
(2, 'Onions', 'Fresh brown onions', 'per kg', 18.00, 65),
(2, 'Cucumber', 'Fresh cucumber', 'each', 12.00, 40),
(2, 'Green Peppers', 'Fresh green peppers', 'each', 16.00, 35),

-- Leafy Greens
(3, 'Spinach', 'Fresh spinach bunch', 'per bunch', 12.00, 25),
(3, 'Kale', 'Fresh kale bunch', 'per bunch', 15.00, 20),
(3, 'Swiss Chard', 'Fresh Swiss chard bunch', 'per bunch', 13.00, 20),
(3, 'Rocket', 'Fresh rocket bunch', 'per bunch', 18.00, 15),
(3, 'Lettuce', 'Fresh lettuce', 'each', 14.00, 25),
(3, 'Cabbage', 'Fresh cabbage', 'each', 20.00, 30),

-- Herbs
(4, 'Parsley', 'Fresh parsley bunch', 'per bunch', 10.00, 20),
(4, 'Coriander', 'Fresh coriander bunch', 'per bunch', 10.00, 25),
(4, 'Mint', 'Fresh mint bunch', 'per bunch', 12.00, 15),
(4, 'Rosemary', 'Fresh rosemary bunch', 'per bunch', 14.00, 15),
(4, 'Thyme', 'Fresh thyme bunch', 'per bunch', 13.00, 12),
(4, 'Basil', 'Fresh basil bunch', 'per bunch', 15.00, 18),

-- Pantry
(5, 'Rice', 'White rice 1kg', '1 kg pack', 28.00, 40),
(5, 'Sugar', 'White sugar 1kg', '1 kg pack', 22.00, 35),
(5, 'Flour', 'Cake flour 1kg', '1 kg pack', 19.00, 30),
(5, 'Cooking Oil', 'Cooking oil 750ml', '750 ml bottle', 32.00, 25),
(5, 'Salt', 'Table salt 500g', '500 g pack', 9.00, 40),
(5, 'Oats', 'Rolled oats 1kg', '1 kg pack', 35.00, 20);
