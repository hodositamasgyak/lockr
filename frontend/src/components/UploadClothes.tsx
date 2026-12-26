
import { useState, type FormEvent } from "react";
import "./UploadClothes.css";

type ClothingItem = {
    name: string;
    category: string;
    color: string;
    image: string;
};

function UploadClothes() {
    const [name, setName] = useState("");
    const [category, setCategory] = useState("Tops");
    const [color, setColor] = useState("");
    const [image, setImage] = useState<File | null>(null);
    const [clothes, setClothes] = useState<ClothingItem[]>([]);

    const handleSubmit = (event: FormEvent) => {
        event.preventDefault();

        if (!image) return;

        const newClothing = {
            name: name,
            category: category,
            color: color,
            image: URL.createObjectURL(image)
        };

        setClothes([...clothes, newClothing]);

        setName("");
        setCategory("Tops");
        setColor("");
        setImage(null);
    };

    return (
        <div className="wardrobe-page">
            <div className="upload-container">
                <h1>Add New Clothing Item</h1>
                <p>Add a new piece to your personal wardrobe.</p>

                <form onSubmit={handleSubmit}>
                    <label>Clothing name</label>
                    <input
                        type="text"
                        placeholder="Example: Oversized Hoodie"
                        value={name}
                        onChange={event => setName(event.target.value)}
                        required
                    />

                    <label>Category</label>
                    <select
                        value={category}
                        onChange={event => setCategory(event.target.value)}
                    >
                        <option>Tops</option>
                        <option>Bottoms</option>
                        <option>Shoes</option>
                        <option>Accessories</option>
                    </select>

                    <label>Color</label>
                    <input
                        type="text"
                        placeholder="Example: Black"
                        value={color}
                        onChange={event => setColor(event.target.value)}
                        required
                    />

                    <label>Clothing image</label>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={event => setImage(event.target.files?.[0] || null)}
                        required
                    />

                    <button type="submit">Add to Wardrobe</button>
                </form>
            </div>

            <div className="clothes-section">
                <h2>My Clothes</h2>
                <p>{clothes.length} items in your wardrobe</p>

                <div className="clothes-grid">
                    {clothes.map((clothing, index) => (
                        <div className="clothing-card" key={index}>
                            <img src={clothing.image} alt={clothing.name} />

                            <div>
                                <h3>{clothing.name}</h3>
                                <p>{clothing.category} · {clothing.color}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default UploadClothes;
