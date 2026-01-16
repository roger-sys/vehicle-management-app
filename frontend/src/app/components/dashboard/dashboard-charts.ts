import { Component, OnInit, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import Chart from 'chart.js/auto';

interface VehicleCostStats {
    vehicleName: string;
    totalCost: number;
}

@Component({
    selector: 'app-dashboard-charts',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="chart-container fade-in">
      <h3>Service Cost Analysis</h3>
      <div class="canvas-wrapper">
        <canvas #costChart></canvas>
      </div>
    </div>
  `,
    styles: [`
    .chart-container {
      background: var(--surface-color);
      border: 1px solid var(--border-color);
      border-radius: 1rem;
      padding: 1.5rem;
      margin-bottom: 2rem;
      box-shadow: var(--shadow-md);
    }
    
    h3 {
      margin-top: 0;
      margin-bottom: 1.5rem;
      color: var(--text-color);
      font-size: 1.1rem;
    }

    .canvas-wrapper {
      position: relative;
      height: 300px;
      width: 100%;
    }

    .fade-in {
      animation: fadeIn 0.5s ease-out;
    }

    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `]
})
export class DashboardChartsComponent implements OnInit, AfterViewInit {
    @ViewChild('costChart') costChartRef!: ElementRef;
    chart: any;
    stats: VehicleCostStats[] = [];

    constructor(private http: HttpClient) { }

    ngOnInit() {
        this.fetchData();
    }

    ngAfterViewInit() {
        // Chart initialization happens after data fetch
    }

    fetchData() {
        this.http.get<VehicleCostStats[]>('http://localhost:8080/api/stats/costs')
            .subscribe(data => {
                this.stats = data;
                this.initChart();
            });
    }

    initChart() {
        if (!this.costChartRef) return;

        const ctx = this.costChartRef.nativeElement.getContext('2d');

        if (this.chart) {
            this.chart.destroy();
        }

        this.chart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: this.stats.map(s => s.vehicleName),
                datasets: [{
                    label: 'Total Service Cost ($)',
                    data: this.stats.map(s => s.totalCost),
                    backgroundColor: 'rgba(99, 102, 241, 0.5)',
                    borderColor: 'rgba(99, 102, 241, 1)',
                    borderWidth: 1,
                    borderRadius: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        },
                        ticks: {
                            color: '#94a3b8'
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            color: '#94a3b8'
                        }
                    }
                }
            }
        });
    }
}
