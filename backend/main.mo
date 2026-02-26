import Text "mo:core/Text";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Map "mo:core/Map";

actor {
  type Product = {
    name : Text;
    category : Text;
    price : Nat;
    description : Text;
    image : Text;
  };

  let products = Map.empty<Text, Product>();

  public shared ({ caller }) func addProduct(name : Text, category : Text, price : Nat, description : Text, image : Text) : async () {
    let product : Product = { name; category; price; description; image };
    products.add(name, product);
  };

  public query ({ caller }) func getAllProducts() : async [Product] {
    products.values().toArray();
  };

  public query ({ caller }) func getProductsByCategory(category : Text) : async [Product] {
    let iter = products.values().filter(
      func(product) {
        Text.equal(product.category, category);
      }
    );
    iter.toArray();
  };
};
