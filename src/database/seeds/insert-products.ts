import { Knex } from "knex";

export async function seed(knex: Knex): Promise<void> {
    // Deletes ALL existing entries
    await knex("products").del();

    // Inserts seed entries
    await knex("products").insert([
        { name:"Nhoque quatro queijos", price: 45.00 },
        { name:"Lasanha à bolonhesa", price: 52.00 },
        { name:"Espaguete à carbonara", price: 48.50 },
        { name:"Risoto de cogumelos", price: 55.00 },
        { name:"Fettuccine Alfredo", price: 47.00 },
        { name:"Pizza margherita", price: 59.90 },
        { name:"Ravioli de ricota com espinafre", price: 49.00 },
        { name:"Penne ao pesto", price: 44.00 },
        { name:"Filé à parmegiana", price: 68.00 },
        { name:"Salada caprese", price: 32.00 },
        { name:"Bruschetta de tomate", price: 25.00 },
        { name:"Tiramisù", price: 22.00 },
        { name:"Panna cotta com frutas vermelhas", price: 20.00 }
    ]);
};
