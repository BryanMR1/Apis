import {Component, Input, OnInit} from '@angular/core';
//Componentes angular material:

import {MatCardModule} from '@angular/material/card';
import {Article} from '../../../domain/model/article.model';

@Component({
  selector: 'app-article-item',
  imports: [
    MatCardModule,
  ],
  templateUrl: './article-item.html',
  styleUrl: './article-item.css'
})
export class ArticleItem implements OnInit {

  @Input() article!: Article;

  ngOnInit(): void {
  }

}
