import { Component, Input, Output, EventEmitter } from '@angular/core';

import { Tarefa } from "../tarefa";
import { CommonModule } from '@angular/common';
@Component({
  imports: [CommonModule],
  selector: 'app-item',
  standalone: true,
  templateUrl: './item.html',
  styleUrls: ['./item.css']
})
export class ItemComponent {
  emEdicao = false;
  @Input() tarefa: Tarefa = new Tarefa("", false);
  @Output() removeTarefa = new EventEmitter();
  @Output() modificaTarefa = new EventEmitter();
}

export class Item {

}