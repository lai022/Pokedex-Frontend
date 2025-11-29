"use client";

interface PokemonCardProps {
  name: string;
  image: string;
  types: string[];
}

export default function PokemonCard({ name, image, types }: PokemonCardProps) {
  return (
    <div className="col-md-4 mb-3">
      <div className="card shadow-sm text-center d-flex flex-row align-items-center p-2">
        <img
          src={image}
          className="card-img-top p-3"
          style={{ width: "120px", height: "100px", objectFit: "contain", margin: "auto" }}
        />
        <div className="card-body">
          <h5 className="card-title text-capitalize">{name}</h5>
          <div className="d-flex flex-row gap-2 justify-content-center">
            {types.map((t, i) => (
              <span key={i} className="badge bg-primary me-1 text-capitalize">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}