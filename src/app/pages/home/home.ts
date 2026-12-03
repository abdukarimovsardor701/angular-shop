import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { inject, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Cart } from '../../shared/cart';
import { computed } from '@angular/core';

interface ProductsResponse {
  products: any[];
  total: number;
  skip: number;
  limit: number;
}

@Component({
  imports: [],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home implements OnInit {
  private cart = inject(Cart);
  private router = inject(Router);
  private apiUrl = 'https://dummyjson.com/products?limit=12&skip=0';
  private http = inject(HttpClient);

  products = signal<any[]>([]);

  searchText = signal('');

  filteredProducts = computed(() => {
    const search = this.searchText().toLowerCase().trim();

    return this.products().filter((product) => product.title.toLowerCase().includes(search));
  });

  ngOnInit() {
    this.getProducts();
  }

  getProducts() {
    this.http.get<ProductsResponse>(this.apiUrl).subscribe({
      next: (data) => {
        this.products.set(data.products);
      },
    });
  }

  goToProduct(id: number) {
    this.router.navigate(['/product', id]);
  }
}
/*
   bu yerda birinchi  cart ni inject qildik chuni cartni kodini bu componetn ishalta olsih uhcun 
   va keyin routerni ham inject qidli uni ham ishalta olish uchun yani uni yukadik va endi uni ozgruvchiga saqlap ishlatish uchun 
  keyin apini ozgaruvchi saqalop oldik  va keyin esa http clini import qilgandi va uni ham ishalta olish uchun bit aozgruvchiga saqp qoydik ishaltihs uchun 
  product signal qildik bita ima uchun desak bu  apidan kelgab shu arr saqalnish uhcun buni yaratik nima uhuchun signal desak bu   qiyamt ozgarsa shu angualrga qiyamt ozgarid buni ham yangila deya olsih uchun yani kuzatish va angualr signal berish uchun 
   ng onit nia desak shu componet ishltip olsih uchunshuniga qoydik 
   get priduct degan funvtion hulas bun ichida paidan maulot kelaypti htttp obsevar qaytaru obseva nima desak kevotgannmaukot kuzati va kelga u bizga beradi 
   subsue esa unga ulandi mufaqlti maulot kelsag u nect kelagd va 
    this.products.set(data.products); bu yerda esa shu product ishga set qilayot kelgan maulotni shunqami 
    sear chimi  deagn uni ham signal qilipdik hcuni 
    ozgrisni seiz suhucn va kein  filet rpdicut qilip va keyin  bu yed hulas nima desak ohirgi hulsoa u
    bu filte imi uzer yozak shani kichkna qilaid va trim qiladi va keyin esa shu funto fchiqirilga 
    oroduct ichida orodu lair ajaritp oladi va uni oshani product ichidan productga kelgan bn user yozgani  tkehsiradi  togrimi shunaq logika bolyaoptimi bu yerda
     go to product  nima desak bu yerda yani  ano  carndi bosganimi oshani detail  page otaidmi bu meinca shu ohirni tushunmadim 
*/
